import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vxs96hbcc.css';
import '../../css/s/sl5xifo8v.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vxs96hbcc"/><path class="sl5xifo8v"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:smartphone-nfc-filled"} {...others} />);
}

export default Component;
