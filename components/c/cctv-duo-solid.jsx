import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lsa2gvb3o.css';
import '../../css/z/zaapd9bsj.css';
import '../../css/u/utph9bc6y.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lsa2gvb3o"/><path class="zaapd9bsj"/><path class="utph9bc6y"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:cctv-duo-solid"} {...others} />);
}

export default Component;
