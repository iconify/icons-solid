import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pqa5ptb2h.css';
import '../../css/f/fajtp5lst.css';
import '../../css/e/e3zboixkq.css';
import '../../css/j/jbx2vl9gk.css';
import '../../css/p/pi51uyqmk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="pqa5ptb2h"/><path class="fajtp5lst wm-a"/><circle class="e3zboixkq wm-a"/><circle class="jbx2vl9gk wm-a"/><path class="pi51uyqmk wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:ham"} {...others} />);
}

export default Component;
