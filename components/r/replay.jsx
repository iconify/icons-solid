import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m-gv-dx8u.css';
import '../../css/b/b88126bkf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m-gv-dx8u"/><path class="b88126bkf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:replay"} {...others} />);
}

export default Component;
