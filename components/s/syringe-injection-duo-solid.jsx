import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/daz18w6rz.css';
import '../../css/h/hd93mebnx.css';
import '../../css/m/mhtahsbnu.css';
import '../../css/y/yxnm8je8b.css';
import '../../css/n/nxy57nd7p.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="daz18w6rz"/><path class="hd93mebnx"/><path class="mhtahsbnu"/><path class="yxnm8je8b"/><path class="nxy57nd7p"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:syringe-injection-duo-solid"} {...others} />);
}

export default Component;
