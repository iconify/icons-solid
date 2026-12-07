import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lvdh3ybpu.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="lvdh3ybpu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"reicon:npm"} {...others} />);
}

export default Component;
