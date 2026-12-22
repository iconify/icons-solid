import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kk1m1lwlp.css';
import '../../css/v/va5sox33o.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kk1m1lwlp"/><path class="va5sox33o"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:cloud-upload-filled"} {...others} />);
}

export default Component;
