import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/eerqzrijo.css';
import '../../css/n/ny73c5bhj.css';
import '../../css/v/vz43rbc3j.css';
import '../../css/x/x28znfqmd.css';
import '../../css/s/sm55b-b9l.css';
import '../../css/k/k59xp_b2h.css';
import '../../css/v/vn17sbcdc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="eerqzrijo"/><path class="ny73c5bhj"/><path class="vz43rbc3j"/><path class="x28znfqmd"/><path class="sm55b-b9l"/><path class="k59xp_b2h"/><path class="vn17sbcdc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:satellite-filled"} {...others} />);
}

export default Component;
