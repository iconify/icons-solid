import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gsrbknb0y.css';
import '../../css/b/bip3awd8k.css';
import '../../css/d/dn05cfbim.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="gsrbknb0y"/><path class="bip3awd8k"/><path class="dn05cfbim"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:ba-4x3"} {...others} />);
}

export default Component;
