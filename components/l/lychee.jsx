import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/o5g3h5tmx.css';
import '../../css/h/h0t-8ab3d.css';
import '../../css/v/v2syttbea.css';
import '../../css/z/zs0v8d5vm.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="o5g3h5tmx"/><path class="h0t-8ab3d"/><path class="v2syttbea"/><path class="zs0v8d5vm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:lychee"} {...others} />);
}

export default Component;
