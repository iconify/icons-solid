import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n_2j1f9to.css';
import '../../css/t/t_qh6sbsu.css';
import '../../css/x/x537r-bhs.css';
import '../../css/h/h5-zs685i.css';
import '../../css/u/u3f0twpja.css';
import '../../css/i/i4qhi8b3h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="n_2j1f9to"/><path class="t_qh6sbsu"/><path class="x537r-bhs"/><path class="h5-zs685i"/><path class="u3f0twpja"/><path class="i4qhi8b3h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bridge"} {...others} />);
}

export default Component;
