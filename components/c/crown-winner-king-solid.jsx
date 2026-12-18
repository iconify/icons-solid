import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/w0ls_nbuy.css';
import '../../css/n/nk3d5pbux.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="w0ls_nbuy"/><path class="nk3d5pbux"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:crown-winner-king-solid"} {...others} />);
}

export default Component;
