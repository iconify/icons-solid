import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/npwo1wxid.css';
import '../../css/w/w87h3qw8j.css';
import '../../css/d/d0q4qccds.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="npwo1wxid"/><path class="w87h3qw8j"/><path class="d0q4qccds"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:upscale"} {...others} />);
}

export default Component;
