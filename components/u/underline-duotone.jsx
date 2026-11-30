import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f0homrydf.css';
import '../../css/e/ej22d6s-a.css';
import '../../css/m/me3s3fbuc.css';
import '../../css/a/apw_wedhf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="f0homrydf"/><path class="ej22d6s-a"/><path class="me3s3fbuc"/><path class="apw_wedhf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:underline-duotone"} {...others} />);
}

export default Component;
