import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/i/in6frnj0y.css';
import '../../css/u/ul95ky88d.css';
import '../../css/g/g-kmxqb-l.css';
import '../../css/n/n73pbuwgr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="in6frnj0y"/><path class="ul95ky88d"/><path class="g-kmxqb-l"/><path class="n73pbuwgr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:map-pin-search-duotone"} {...others} />);
}

export default Component;
