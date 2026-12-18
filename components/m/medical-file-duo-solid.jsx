import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/eq0x5bw-p.css';
import '../../css/x/x9he-gfvq.css';
import '../../css/m/m0mm7cbea.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="eq0x5bw-p"/><path class="x9he-gfvq"/><path class="m0mm7cbea"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:medical-file-duo-solid"} {...others} />);
}

export default Component;
