import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr3m0j8kt.css';
import '../../css/i/iu_mp3bgq.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="zr3m0j8kt"/><path clip-rule="evenodd" class="iu_mp3bgq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:database-solid"} {...others} />);
}

export default Component;
