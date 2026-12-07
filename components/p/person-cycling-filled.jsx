import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pm73iyntv.css';
import '../../css/y/ywrez9dnk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pm73iyntv"/><path class="ywrez9dnk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:person-cycling-filled"} {...others} />);
}

export default Component;
