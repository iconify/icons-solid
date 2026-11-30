import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l4w2qgb5x.css';
import '../../css/g/gyr7e8bxm.css';
import '../../css/s/s4b70qbku.css';
import '../../css/g/ga_2v9b1m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="l4w2qgb5x"/><path class="gyr7e8bxm"/><path class="s4b70qbku"/><path class="ga_2v9b1m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:waves-arrow-down"} {...others} />);
}

export default Component;
