import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m5e6rvo9z.css';
import '../../css/c/c2aa_qliq.css';
import '../../css/v/vz4cx9bhr.css';
import '../../css/r/rhhb8cc0g.css';
import '../../css/n/nsb7lyblk.css';
import '../../css/d/d5dz69etl.css';
import '../../css/w/wc2lv1bjr.css';
import '../../css/p/piegd6z1u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="m5e6rvo9z"/><path class="c2aa_qliq"/><path class="vz4cx9bhr"/><path class="rhhb8cc0g"/><path class="nsb7lyblk"/><path class="d5dz69etl"/><path class="wc2lv1bjr"/><path class="piegd6z1u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:distribute-vertical-filled"} {...others} />);
}

export default Component;
