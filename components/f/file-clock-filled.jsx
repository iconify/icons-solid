import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hch53ib7w.css';
import '../../css/s/simhxwbdd.css';
import '../../css/l/l_fae7rzf.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="hch53ib7w"/><path class="simhxwbdd"/><path class="l_fae7rzf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:file-clock-filled"} {...others} />);
}

export default Component;
