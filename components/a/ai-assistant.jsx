import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pfqpp4buh.css';
import '../../css/y/y4u-o7bze.css';
import '../../css/d/d49t-hbnv.css';
import '../../css/s/sm3ztf2yc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="pfqpp4buh"/><circle class="y4u-o7bze"/><circle class="d49t-hbnv"/><path class="sm3ztf2yc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ai-assistant"} {...others} />);
}

export default Component;
