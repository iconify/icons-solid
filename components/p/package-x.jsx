import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qbmipm97t.css';
import '../../css/f/ftgd4fbcb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qbmipm97t"/><path class="ftgd4fbcb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:package-x"} {...others} />);
}

export default Component;
