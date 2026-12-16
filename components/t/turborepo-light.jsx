import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/iinz_lxec.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="iinz_lxec"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:turborepo-light"} {...others} />);
}

export default Component;
