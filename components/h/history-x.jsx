import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/badi6cbxt.css';
import '../../css/y/yt8-4ab6c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="badi6cbxt"/><path class="yt8-4ab6c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:history-x"} {...others} />);
}

export default Component;
