import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kf_sedcdg.css';
import '../../css/z/zr3m0j8kt.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="kf_sedcdg"/><path clip-rule="evenodd" class="zr3m0j8kt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:database-duo-solid"} {...others} />);
}

export default Component;
