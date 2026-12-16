import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x9wkk-obs.css';
import '../../css/d/dh8zkabxn.css';
import '../../css/s/svkbafq6a.css';
import '../../css/a/ak3f9-bfo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="x9wkk-obs"/><path class="dh8zkabxn wm-s"/><path class="svkbafq6a"/><path class="ak3f9-bfo wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:banknote-arrow-up-duo"} {...others} />);
}

export default Component;
