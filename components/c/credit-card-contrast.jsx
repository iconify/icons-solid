import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x8d4_kbqb.css';
import '../../css/t/t0dwagwpv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="x8d4_kbqb"/><path class="t0dwagwpv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:credit-card-contrast"} {...others} />);
}

export default Component;
