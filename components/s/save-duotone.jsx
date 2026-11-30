import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m_zjykfeh.css';
import '../../css/a/arrlnhb0r.css';
import '../../css/k/kng8cebte.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="m_zjykfeh"/><path class="m_zjykfeh"/><path class="arrlnhb0r"/><path class="kng8cebte"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:save-duotone"} {...others} />);
}

export default Component;
