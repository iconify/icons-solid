import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rftd37bmo.css';
import '../../css/c/cw3rrginz.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="rftd37bmo"/><path class="cw3rrginz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:clipboard-check-duo-solid"} {...others} />);
}

export default Component;
