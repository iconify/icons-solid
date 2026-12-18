import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gxgwau30q.css';
import '../../css/y/yc-qfwyik.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gxgwau30q"/><path class="yc-qfwyik"/><line x1="9.25" x2="9.25" y1="4.27" y2="18.27"/><line x1="14.75" x2="14.75" y1="5.73" y2="19.73"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:warp"} {...others} />);
}

export default Component;
