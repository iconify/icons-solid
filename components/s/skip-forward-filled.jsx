import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/ntoht9b2i.css';
import '../../css/i/ie1fkab5w.css';
import '../../css/g/gg6jr8oaf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ntoht9b2i"/><path class="ie1fkab5w"/><path class="gg6jr8oaf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:skip-forward-filled"} {...others} />);
}

export default Component;
