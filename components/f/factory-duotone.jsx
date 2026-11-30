import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n2gwj9b2x.css';
import '../../css/t/t9vny28ww.css';
import '../../css/r/rvtuvmt4n.css';
import '../../css/t/to-g7feek.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="n2gwj9b2x"/><path class="t9vny28ww"/><path class="rvtuvmt4n"/><path class="n2gwj9b2x"/><path class="to-g7feek"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:factory-duotone"} {...others} />);
}

export default Component;
