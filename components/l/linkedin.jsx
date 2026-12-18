import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bpkqkccnr.css';
import '../../css/d/d5_thbkmw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="bpkqkccnr"/><path class="d5_thbkmw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:linkedin"} {...others} />);
}

export default Component;
