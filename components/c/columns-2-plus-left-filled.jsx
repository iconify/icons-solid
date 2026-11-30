import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rquyktb5o.css';
import '../../css/q/qe61bp5wb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rquyktb5o"/><path class="qe61bp5wb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:columns-2-plus-left-filled"} {...others} />);
}

export default Component;
