import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sr2j5hbss.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="sr2j5hbss"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:code-playhead-solid"} {...others} />);
}

export default Component;
