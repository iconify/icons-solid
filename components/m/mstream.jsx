import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tk4z7ub6i.css';
import '../../css/p/pmcsz7wcc.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="tk4z7ub6i"/><path class="pmcsz7wcc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:mstream"} {...others} />);
}

export default Component;
