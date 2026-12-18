import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/oy3iymb7t.css';
import '../../css/p/p1rxw5qph.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="oy3iymb7t"/><path class="p1rxw5qph"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:check-tick-circle-contrast"} {...others} />);
}

export default Component;
