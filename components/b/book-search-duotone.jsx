import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/joco0pb4p.css';
import '../../css/q/quqxx_bvb.css';
import '../../css/a/a5e4ytbme.css';
import '../../css/h/hysqbct0q.css';
import '../../css/i/i5ctgrq3h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="joco0pb4p"/><path class="quqxx_bvb"/><path class="a5e4ytbme"/><path class="hysqbct0q"/><path class="i5ctgrq3h"/><path class="quqxx_bvb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:book-search-duotone"} {...others} />);
}

export default Component;
