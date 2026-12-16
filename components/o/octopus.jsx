import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bztfpq54r.css';
import '../../css/a/ash8l3bie.css';
import '../../css/k/keu1r-c1o.css';
import '../../css/r/rewe7pbwp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="bztfpq54r wm-a"/><path class="ash8l3bie wm-k"/><path class="keu1r-c1o wm-k"/><path class="rewe7pbwp wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:octopus"} {...others} />);
}

export default Component;
