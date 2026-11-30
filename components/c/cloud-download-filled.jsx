import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hv6w96v4y.css';
import '../../css/d/d3rwds22f.css';
import '../../css/e/erumosb7x.css';
import '../../css/a/a171m_bbe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="hv6w96v4y"/><path class="d3rwds22f"/><path class="erumosb7x"/><path class="a171m_bbe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cloud-download-filled"} {...others} />);
}

export default Component;
