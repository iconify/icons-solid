import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zheo48bbw.css';
import '../../css/w/w0ls_nbuy.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zheo48bbw"/><path class="w0ls_nbuy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:crown-winner-king-duo-solid"} {...others} />);
}

export default Component;
