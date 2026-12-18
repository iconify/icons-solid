import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kjbejob0g.css';
import '../../css/d/dna3o7uak.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kjbejob0g"/><path class="dna3o7uak"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:chevron-down-contrast"} {...others} />);
}

export default Component;
