import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qc35yjb8h.css';
import '../../css/e/e2yiksi1e.css';
import '../../css/c/cj3msbc3h.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qc35yjb8h wm-k"/><path class="e2yiksi1e wm-k"/><path class="cj3msbc3h wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:ladybug"} {...others} />);
}

export default Component;
