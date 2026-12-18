import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yd-0plynx.css';
import '../../css/j/ju2d-poae.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yd-0plynx"/><path class="ju2d-poae"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-u-up-right"} {...others} />);
}

export default Component;
