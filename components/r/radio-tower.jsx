import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/f/fqco056wn.css';
import '../../css/p/p5codrakh.css';
import '../../css/h/hll6_jbah.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="fqco056wn wm-shadow"/><path class="p5codrakh wm-shadow"/><path class="hll6_jbah"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:radio-tower"} {...others} />);
}

export default Component;
