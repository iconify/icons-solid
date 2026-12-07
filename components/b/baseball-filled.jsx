import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ol1y12b5p.css';
import '../../css/z/zub_qmb8m.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ol1y12b5p"/><path class="zub_qmb8m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:baseball-filled"} {...others} />);
}

export default Component;
