import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sfuyqj3rc.css';
import '../../css/p/p_flhjbml.css';
import '../../css/r/rzd-44bja.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="sfuyqj3rc"/><circle class="p_flhjbml"/><path class="rzd-44bja"/><line x1="14.5" x2="18" y1="10" y2="10"/><line x1="14.5" x2="18" y1="14" y2="14"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:contact-card"} {...others} />);
}

export default Component;
