import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lhcq-xb3l.css';
import '../../css/e/eyg7d7b1m.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lhcq-xb3l"/><path class="eyg7d7b1m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:bug-x-filled"} {...others} />);
}

export default Component;
