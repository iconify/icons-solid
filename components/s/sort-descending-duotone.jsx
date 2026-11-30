import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hr2odxbdd.css';
import '../../css/z/z14bigyem.css';
import '../../css/o/oddmp6u5n.css';
import '../../css/u/ug3z9lush.css';
import '../../css/k/k6nj2fbya.css';
import '../../css/g/gyhn2rx9u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="hr2odxbdd"/><path class="z14bigyem"/><path class="oddmp6u5n"/><path class="ug3z9lush"/><path class="k6nj2fbya"/><path class="gyhn2rx9u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:sort-descending-duotone"} {...others} />);
}

export default Component;
