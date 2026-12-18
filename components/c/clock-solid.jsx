import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kb70wf49g.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="kb70wf49g"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:clock-solid"} {...others} />);
}

export default Component;
