import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sajrplb-y.css';
import '../../css/p/phte4nbix.css';
import '../../css/s/suz_rvesx.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="sajrplb-y"/><path class="phte4nbix"/><path class="suz_rvesx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:nomi"} {...others} />);
}

export default Component;
