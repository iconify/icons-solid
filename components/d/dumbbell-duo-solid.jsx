import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv70sbcdc.css';
import '../../css/l/lbe23mbht.css';
import '../../css/c/czkn-acbl.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="sv70sbcdc"/><path class="lbe23mbht"/><path class="czkn-acbl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:dumbbell-duo-solid"} {...others} />);
}

export default Component;
