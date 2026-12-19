import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x9g9yp5pd.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="x9g9yp5pd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:timeslot"} {...others} />);
}

export default Component;
