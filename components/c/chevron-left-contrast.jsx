import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pqhnoywqv.css';
import '../../css/b/bwl880mzl.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pqhnoywqv"/><path class="bwl880mzl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:chevron-left-contrast"} {...others} />);
}

export default Component;
