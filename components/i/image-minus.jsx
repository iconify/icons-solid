import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/jlsoduhdu.css';
import '../../css/w/wpf8cboio.css';
import '../../css/t/tgic7sbbo.css';
import '../../css/b/by1dqpbds.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="jlsoduhdu"/><path class="wpf8cboio"/><path class="tgic7sbbo"/><path class="by1dqpbds"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:image-minus"} {...others} />);
}

export default Component;
