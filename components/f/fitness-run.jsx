import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/loq9vnbcd.css';
import '../../css/f/f01scd0-o.css';
import '../../css/l/laxdzv83w.css';
import '../../css/g/gksprd_vm.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="loq9vnbcd"/><path class="f01scd0-o"/><path class="laxdzv83w"/><path class="gksprd_vm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:fitness-run"} {...others} />);
}

export default Component;
