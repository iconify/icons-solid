import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pdu38qfnx.css';
import '../../css/v/vxgsi3o8i.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pdu38qfnx"/><path class="vxgsi3o8i"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:medical-file-contrast"} {...others} />);
}

export default Component;
