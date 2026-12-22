import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/opgr9y3rd.css';
import '../../css/o/o7kgjzu4r.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="opgr9y3rd"/><path class="o7kgjzu4r"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:bug-off-filled"} {...others} />);
}

export default Component;
