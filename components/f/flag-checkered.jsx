import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cq4h1bh_z.css';
import '../../css/n/n82-tz0uv.css';
import '../../css/i/ifrj-tf1r.css';
import '../../css/m/m9gezur_u.css';
import '../../css/x/xq4ofz_ay.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="cq4h1bh_z wm-k"/><path class="n82-tz0uv wm-k"/><path class="ifrj-tf1r wm-k"/><path class="m9gezur_u wm-a"/><path class="wm-a xq4ofz_ay"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:flag-checkered"} {...others} />);
}

export default Component;
