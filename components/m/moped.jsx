import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gwng6xb1l.css';
import '../../css/n/nu79i9qwo.css';
import '../../css/y/yiht9lwij.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="gwng6xb1l"/><path class="nu79i9qwo"/><path class="yiht9lwij"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:moped"} {...others} />);
}

export default Component;
